// src/lib/WaitingList.test.ts
import { describe, expect, it } from "vitest";
import { WaitingList } from "../utils/waitinglist";

describe("WaitingList", () => {
  it("starts empty with the default capacity", () => {
    const waitingList = new WaitingList();

    expect(waitingList.state()).toEqual([]);
    expect(waitingList.total()).toBe(0);
  });

  it("matches the example flow from the spec", () => {
    const waitingList = new WaitingList(10);

    expect(waitingList.state()).toEqual([]);

    waitingList.add(3);
    expect(waitingList.state()).toEqual([3]);

    waitingList.add(13);
    expect(waitingList.state()).toEqual([6, 10]);

    waitingList.add(22);
    expect(waitingList.state()).toEqual([8, 10, 10, 10]);

    const firstTake = waitingList.take(4);
    expect(firstTake).toBe(4);
    expect(waitingList.state()).toEqual([8, 10, 10, 6]);

    const secondTake = waitingList.take(7);
    expect(secondTake).toBe(7);
    expect(waitingList.state()).toEqual([8, 10, 9]);

    expect(waitingList.total()).toBe(27);

    const thirdTake = waitingList.take(20);
    expect(thirdTake).toBe(20);
    expect(waitingList.state()).toEqual([7]);

    expect(waitingList.total()).toBe(7);
  });

  it("does nothing when adding 0 creators", () => {
    const waitingList = new WaitingList(10);

    waitingList.add(5);
    waitingList.add(0);

    expect(waitingList.state()).toEqual([5]);
    expect(waitingList.total()).toBe(5);
  });

  it("does nothing when taking 0 creators", () => {
    const waitingList = new WaitingList(10);

    waitingList.add(5);

    const taken = waitingList.take(0);

    expect(taken).toBe(0);
    expect(waitingList.state()).toEqual([5]);
    expect(waitingList.total()).toBe(5);
  });

  it("takes only the available creators when taking more than the total", () => {
    const waitingList = new WaitingList(10);

    waitingList.add(7);

    const taken = waitingList.take(20);

    expect(taken).toBe(7);
    expect(waitingList.state()).toEqual([]);
    expect(waitingList.total()).toBe(0);
  });

  it("takes from the oldest cohort first without emptying newer cohorts", () => {
    const waitingList = new WaitingList(10);

    waitingList.add(22);

    expect(waitingList.state()).toEqual([2, 10, 10]);
    expect(waitingList.total()).toBe(22);

    const taken = waitingList.take(7);

    expect(taken).toBe(7);
    expect(waitingList.state()).toEqual([2, 10, 3]);
    expect(waitingList.total()).toBe(15);
  });

  it("supports a cohort capacity of 1", () => {
    const waitingList = new WaitingList(1);

    waitingList.add(3);

    expect(waitingList.state()).toEqual([1, 1, 1]);
    expect(waitingList.total()).toBe(3);

    const taken = waitingList.take(2);

    expect(taken).toBe(2);
    expect(waitingList.state()).toEqual([1]);
    expect(waitingList.total()).toBe(1);
  });

  it("fills the newest partial cohort before creating new cohorts", () => {
    const waitingList = new WaitingList(10);

    waitingList.add(6);
    waitingList.add(8);

    expect(waitingList.state()).toEqual([4, 10]);
    expect(waitingList.total()).toBe(14);
  });

  it("adds full cohorts and a partial cohort in the correct newest-to-oldest order", () => {
    const waitingList = new WaitingList(10);

    waitingList.add(28);

    expect(waitingList.state()).toEqual([8, 10, 10]);
    expect(waitingList.total()).toBe(28);
  });

  it("removes empty cohorts after taking creators", () => {
    const waitingList = new WaitingList(10);

    waitingList.add(25);
    expect(waitingList.state()).toEqual([5, 10, 10]);

    const taken = waitingList.take(10);

    expect(taken).toBe(10);
    expect(waitingList.state()).toEqual([5, 10]);
    expect(waitingList.total()).toBe(15);
  });

  it("partially reduces the oldest cohort when taking fewer than its size", () => {
    const waitingList = new WaitingList(10);

    waitingList.add(25);
    expect(waitingList.state()).toEqual([5, 10, 10]);

    const taken = waitingList.take(4);

    expect(taken).toBe(4);
    expect(waitingList.state()).toEqual([5, 10, 6]);
    expect(waitingList.total()).toBe(21);
  });


  it("throws when capacity is 0", () => {
    expect(() => new WaitingList(0)).toThrow(
      "Capacity must be a positive integer",
    );
  });

  it("throws when capacity is negative", () => {
    expect(() => new WaitingList(-1)).toThrow(
      "Capacity must be a positive integer",
    );
  });

  it("throws when capacity is not an integer", () => {
    expect(() => new WaitingList(2.5)).toThrow(
      "Capacity must be a positive integer",
    );
  });

  it("throws when adding a negative number", () => {
    const waitingList = new WaitingList(10);

    expect(() => waitingList.add(-1)).toThrow(
      "add count must be a non-negative integer",
    );
  });

  it("throws when adding a decimal number", () => {
    const waitingList = new WaitingList(10);

    expect(() => waitingList.add(1.5)).toThrow(
      "add count must be a non-negative integer",
    );
  });

  it("throws when taking a negative number", () => {
    const waitingList = new WaitingList(10);

    expect(() => waitingList.take(-1)).toThrow(
      "take count must be a non-negative integer",
    );
  });

  it("throws when taking a decimal number", () => {
    const waitingList = new WaitingList(10);

    expect(() => waitingList.take(1.5)).toThrow(
      "take count must be a non-negative integer",
    );
  });
});