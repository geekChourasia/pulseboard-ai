"use client";
import * as Comlink from "comlink";
import { useEffect, useRef, useState } from "react";
import { stats } from "./engine";

export default function Page() {
  const api = useRef<Comlink.Remote<{ stats: typeof stats }> | null>(null);
  const [frame, setFrame] = useState(0);
  const [result, setResult] = useState("");

  useEffect(() => {
    const worker = new Worker(new URL("./data.worker.ts", import.meta.url));
    api.current = Comlink.wrap(worker);
    let id = requestAnimationFrame(function tick() {
      setFrame((f) => f + 1);
      id = requestAnimationFrame(tick);
    });
    return () => {
      cancelAnimationFrame(id);
      worker.terminate();
    };
  }, []);

  return (
    <main>
      <p>Frame: {frame}</p>
      <button onClick={() => setResult(JSON.stringify(stats()))}>Main thread</button>
      <button onClick={async () => setResult(JSON.stringify(await api.current!.stats()))}>
        Web Worker
      </button>
      <p>{result}</p>
    </main>
  );
}
