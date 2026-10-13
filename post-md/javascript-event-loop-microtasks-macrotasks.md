# JavaScript Event Loop: Microtasks and Macrotasks Explained

JavaScript often looks as if several things happen at once: a timer finishes, a network response arrives, and a Promise resolves. On a browser's main thread, however, JavaScript normally runs one piece of code at a time. The **event loop** decides which piece gets its turn next.

The most useful rule to remember is:

> Run the current task and its synchronous code, drain every microtask, possibly render, and then run the next task.

This article builds that rule from the ground up and then tests it with runnable examples.

## The four parts of the mental model

### 1. The call stack

The call stack tracks the JavaScript that is executing now. Calling a function adds its execution context to the stack; returning removes it. Only the item at the top can run.

```js
function greet() {
  console.log("Hello");
}

greet();
```

The script starts, `greet()` is pushed onto the stack, `console.log()` runs, and `greet()` returns. This is all synchronous.

The ECMAScript specification describes this more precisely as a stack of [execution contexts](https://tc39.es/ecma262/multipage/executable-code-and-execution-contexts.html#sec-execution-contexts).

### 2. Tasks, often called macrotasks

A **task** is a unit of work such as:

- running a script;
- dispatching an event; or
- running a ready `setTimeout()` callback.

"Macrotask" is common teaching terminology used to contrast these with microtasks. It is not the term used by the HTML Standard; the standard calls them **tasks**. It also allows an event loop to have multiple task queues, rather than requiring one universal FIFO queue. Tasks from the same source keep their required order, while the browser can choose between task queues. See the HTML Standard's definitions of [event loops and task queues](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops).

### 3. Microtasks

A **microtask** is deferred work that runs at a microtask checkpoint, before the browser moves on to another task. Common sources are:

- callbacks registered with `Promise.prototype.then()`, `.catch()`, or `.finally()`;
- code after an `await`; and
- callbacks passed to `queueMicrotask()`.

ECMAScript specifies Promise reactions as jobs, and HTML maps Promise jobs onto its microtask queue. The relevant specifications are [ECMAScript Promise reaction jobs](https://tc39.es/ecma262/multipage/control-abstraction-objects.html#sec-newpromisereactionjob) and HTML's [HostEnqueuePromiseJob](https://html.spec.whatwg.org/multipage/webappapis.html#hostenqueuepromisejob).

The important difference is that the microtask queue is drained completely. If one microtask adds another, the new one also runs before the next task. This behavior is defined by HTML's [microtask checkpoint algorithm](https://html.spec.whatwg.org/multipage/webappapis.html#perform-a-microtask-checkpoint).

### 4. The event loop

For browser JavaScript, this simplified cycle is accurate enough for everyday reasoning:

1. Choose and run one task. The initial script itself is a task.
2. When its JavaScript stack is empty, perform a microtask checkpoint.
3. Run microtasks in queue order until the microtask queue is empty, including microtasks added by other microtasks.
4. The browser may update rendering if there is a rendering opportunity.
5. Choose another runnable task and repeat.

The task-then-checkpoint order comes from the HTML [event loop processing model](https://html.spec.whatwg.org/multipage/webappapis.html#event-loop-processing-model). Rendering is conditional: a browser does not have to paint after every task. Its rules for rendering opportunities are described under [updating the rendering](https://html.spec.whatwg.org/multipage/webappapis.html#update-the-rendering).

> **Browser-only behavior:** rendering and painting belong to the browser model. Node.js has an event loop but no browser rendering step.

## Example 1: `setTimeout`, Promise, and `queueMicrotask`

Run this in a browser console or with Node.js:

```js
console.log("script start");

setTimeout(() => console.log("timeout"), 0);

Promise.resolve().then(() => console.log("promise"));

queueMicrotask(() => console.log("queueMicrotask"));

console.log("script end");
```

Exact output:

```text
script start
script end
promise
queueMicrotask
timeout
```

Here is the execution trace:

| Step | Running code | Task queue state | Microtask queue state | Output added |
| ---: | --- | --- | --- | --- |
| 1 | Initial script starts | Empty | Empty | `script start` |
| 2 | `setTimeout(...)` | Timer task will become runnable | Empty | — |
| 3 | `Promise.resolve().then(...)` | Timer pending | Promise reaction | — |
| 4 | `queueMicrotask(...)` | Timer pending | Promise reaction, then `queueMicrotask` callback | — |
| 5 | Initial script finishes | Timer pending | Both microtasks waiting | `script end` |
| 6 | Microtask checkpoint | Timer pending | `queueMicrotask` callback remains | `promise` |
| 7 | Microtask checkpoint continues | Timer pending | Empty | `queueMicrotask` |
| 8 | Next eligible timer task runs | Empty | Empty | `timeout` |

Why does `"promise"` come before `"queueMicrotask"`? The already-resolved Promise queues its reaction first. `queueMicrotask()` is called afterward, so its callback goes behind that reaction in the same microtask queue.

Why is the zero-delay timer last? Zero milliseconds is a delay threshold, not permission to interrupt the current task. The callback can run only when the host schedules its task. The HTML specification defines this behavior in the [timer initialization steps](https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html#timer-initialisation-steps).

## Example 2: microtasks created inside other work

```js
console.log("script");

setTimeout(() => {
  console.log("timer 1");
  queueMicrotask(() => console.log("microtask in timer 1"));
  setTimeout(() => console.log("timer 3"), 0);
}, 0);

setTimeout(() => console.log("timer 2"), 0);

queueMicrotask(() => {
  console.log("microtask 1");
  queueMicrotask(() => console.log("nested microtask"));
});
```

Exact output:

```text
script
microtask 1
nested microtask
timer 1
microtask in timer 1
timer 2
timer 3
```

Two details explain the result:

1. `microtask 1` adds `nested microtask`. The checkpoint does not stop, so the nested microtask runs before any timer.
2. After `timer 1` finishes, another checkpoint runs immediately. Therefore `microtask in timer 1` runs before `timer 2`. `timer 3` was registered later and runs after the earlier timers.

This is why microtasks are useful for small follow-up operations that must happen before external events get another turn.

## Example 3: `async`/`await` also uses microtasks

```js
async function demo() {
  console.log("inside: before await");
  await 0;
  console.log("inside: after await");
}

console.log("script: start");
demo();
Promise.resolve().then(() => console.log("promise callback"));
console.log("script: end");
```

Exact output:

```text
script: start
inside: before await
script: end
inside: after await
promise callback
```

An async function runs synchronously until it reaches `await`. It then suspends, and its continuation is scheduled through Promise machinery. Even `await 0` yields: the code after it does not continue on the current stack. In this example, that continuation is queued before the later `.then()` callback, so it runs first. See ECMAScript's [`Await` operation](https://tc39.es/ecma262/multipage/control-abstraction-objects.html#await).

## Example 4: bounded microtask starvation

Because a checkpoint must keep draining newly queued microtasks, an endless chain can prevent timers, input handling, and browser rendering from getting a turn. This safe example stops after five iterations:

```js
let remaining = 5;

setTimeout(() => console.log("timer"), 0);

function repeat() {
  console.log("microtask " + (6 - remaining));
  remaining -= 1;

  if (remaining > 0) {
    queueMicrotask(repeat);
  }
}

queueMicrotask(repeat);
console.log("script end");
```

Exact output:

```text
script end
microtask 1
microtask 2
microtask 3
microtask 4
microtask 5
timer
```

If `repeat()` always queued itself, the microtask queue would never become empty and the timer would not run. Do not try the unbounded version in a production page.

## Common misconceptions

### "A zero-millisecond timer runs immediately"

It does not. `setTimeout(fn, 0)` schedules `fn` for a future task after the delay requirements are satisfied. Current synchronous code and all pending microtasks still run first.

### "Promises run in parallel"

Creating a Promise does not create a thread. The Promise executor runs synchronously. Its reaction callbacks are scheduled as jobs that browsers process as microtasks. Separate browser APIs may perform work outside the JavaScript thread, but their JavaScript callbacks still need a scheduled turn.

### "There is one callback queue"

There are different scheduling mechanisms. HTML formally permits multiple task queues and defines a separate microtask queue. Treating everything as one queue produces incorrect output predictions.

### "The browser renders after every line or task"

Rendering happens only when the browser has a rendering opportunity. A long task or an endlessly refilled microtask queue can delay visible updates.

### "A microtask is always faster"

Microtasks have higher scheduling priority relative to the next task, but that does not make expensive work cheap. Heavy work in a microtask still blocks the main thread.

## Practical guidance

- Use Promises and `async`/`await` to express dependencies between asynchronous operations.
- Use `queueMicrotask()` only for short consistency or cleanup work that must happen after the current stack but before the next task.
- Do not recursively queue unbounded microtasks. They can starve user input, timers, network callbacks, and rendering.
- Split CPU-heavy work into chunks that yield back to the event loop, or move it to a Web Worker.
- Do not depend on ordering between unrelated task sources. Depend only on ordering guaranteed by the API you use.
- When debugging, label each scheduled callback as synchronous code, a microtask, or a task. Then apply the one-task-and-drain-microtasks rule.

## Browser versus Node.js

The examples above produce the shown output in modern browsers and Node.js, but their host event loops are not identical.

Browsers use the HTML task/microtask model and may render between turns. Node.js uses libuv phases such as timers, poll, and check; `setImmediate()` is also Node-specific. Node additionally has a `process.nextTick()` queue with behavior separate from the standard microtask queue. The Node documentation recommends `queueMicrotask()` for most portable userland deferral and explains CommonJS-versus-ES-module ordering details in [When to use `queueMicrotask()` vs. `process.nextTick()`](https://nodejs.org/api/process.html#when-to-use-queuemicrotask-vs-processnexttick).

For server-side scheduling questions, use Node's own [event loop guide](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick) instead of assuming every browser rule maps directly to Node.

## A compact prediction checklist

When asked what a snippet prints:

1. Run all synchronous statements in order.
2. Record each task that is scheduled.
3. Record each microtask in the order it is queued.
4. When the current task ends, drain microtasks completely, including new ones they add.
5. Allow for a possible browser render.
6. Run the next task and repeat from step 4.

In short: **synchronous code first, then all microtasks, then the next task**.

## Official references

- [WHATWG HTML: Event loops](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops)
- [WHATWG HTML: Perform a microtask checkpoint](https://html.spec.whatwg.org/multipage/webappapis.html#perform-a-microtask-checkpoint)
- [WHATWG HTML: Microtask queuing](https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html#microtask-queuing)
- [ECMAScript: Promise objects](https://tc39.es/ecma262/multipage/control-abstraction-objects.html#sec-promise-objects)
- [ECMAScript: Await](https://tc39.es/ecma262/multipage/control-abstraction-objects.html#await)
- [Node.js: The event loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)
