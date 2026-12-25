"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

type Task = { id: number; text: string; done: boolean };

const start: Array<Task> = [
  { id: 1, text: "Water the plants", done: true },
  { id: 2, text: "Buy coffee", done: false },
  { id: 3, text: "Back up the server", done: false },
];
const devices = ["Laptop", "Phone"];

export default function TodoDemo() {
  const [lists, setLists] = useState([start, start]);
  const nextId = useRef(4);
  const timers = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  /** Changes one device now and the other when the message gets there. */
  const change = (device: number, edit: (list: Array<Task>) => Array<Task>) => {
    const apply = (target: number) =>
      setLists((all) =>
        all.map((list, i) => (i === target ? edit(list) : list)),
      );
    apply(device);
    timers.current.push(setTimeout(() => apply(1 - device), 250));
  };

  const add = (event: FormEvent<HTMLFormElement>, device: number) => {
    event.preventDefault();
    const field = event.currentTarget.elements.namedItem("task");
    if (!(field instanceof HTMLInputElement) || !field.value.trim()) return;
    const task = {
      id: nextId.current++,
      text: field.value.trim(),
      done: false,
    };
    field.value = "";
    change(device, (list) => [...list, task].slice(-6));
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {devices.map((device, i) => (
        <div key={device} className="min-w-0">
          <p className="mb-2 text-sm">{device}</p>
          <div className="flex flex-col border-2 border-white/10 bg-[#2b2137] p-3 sm:min-h-64">
            <ul className="flex flex-col">
              {lists[i].map(({ id, text, done }) => (
                <li key={id} className="fade-in flex items-center gap-2">
                  <label className="flex min-w-0 flex-grow cursor-pointer items-center gap-3 py-1.5">
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() =>
                        change(i, (list) =>
                          list.map((task) =>
                            task.id === id ? { ...task, done: !done } : task,
                          ),
                        )
                      }
                      className="accent-sakura-3 size-4 shrink-0"
                    />
                    <span
                      className={`truncate ${done ? "text-white/60 line-through" : ""}`}
                    >
                      {text}
                    </span>
                  </label>
                  <button
                    type="button"
                    aria-label={`Remove ${text}`}
                    onClick={() =>
                      change(i, (list) => list.filter((task) => task.id !== id))
                    }
                    className="size-8 shrink-0 cursor-pointer text-white/60 hover:text-white"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
            <form onSubmit={(event) => add(event, i)} className="mt-auto pt-2">
              <input
                name="task"
                aria-label={`Add a task on the ${device.toLowerCase()}`}
                placeholder="Add a task"
                maxLength={40}
                autoComplete="off"
                className="focus-visible:border-sakura-2 w-full border-b-2 border-white/20 bg-transparent py-1.5 outline-none placeholder:text-white/60"
              />
            </form>
          </div>
        </div>
      ))}
    </div>
  );
}
