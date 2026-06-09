# elective project

## Project Setup

```sh
bun install
```

### Compile and Hot-Reload for Development

```sh
bun dev
```

### Type-Check, Compile and Minify for Production

```sh
bun run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
bun test:unit
```

### AI Usage

I used AI to double check my edge cases and build my test cases, I also asked it to look at my first pass code for any computation improvements. One interesting thing it suggested that i used was tracking my total amount as a static value. As I initally was calculating it every time on the fly and since its a just a number tracking it has a low memory cost and made getting the total number on an extreme size less compute intensive. There were some sections (such as it recommending to repersent the queue in an order that allowed for Push) that i felt the AI was overcomplicating it for the sake of it that I decided to not implement. It was important to make sure I implemented the core buisness logic then use it as a pair programmer to help me improve it where I felt made sense

It was a personal choice to use Vue as its the thing I'm the most comfortable when creating UIs quickly


### Performance Considerations 
I understand that unshift isn't the best operation to use in Javascript its pretty slow under the hood there are different data structures that could be used to allow for faster performance such as a double ended queue. I just think for this simple take home that might be overengineering. there is also an option to store it internally in the reverse order and allow for use of push the flip in display again felt a little to overengineered for this purpose.