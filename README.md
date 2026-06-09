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

I used AI to double check my edge cases and build my test cases, I also asked it to look at my first pass code for any computation improvements. One interesting thing it suggested that i used was tracking my total amount as a static value. As I initally was calculating it every time on the fly and since its a just a number tracking it has a low memory cost and made getting the total number on an extreme size less compute intensive. 

It was a personal choice to use Vue as its the thing I'm the most comfortable when creating UIs quickly
