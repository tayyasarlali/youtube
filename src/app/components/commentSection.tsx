"use client";

import { useState } from "react";

export default function CommentSection() {
  const [comments, setComments] = useState<string[]>([]);
  const [input, setInput] = useState("");

  const addComment = () => {
    if (!input.trim()) return;
    setComments([input, ...comments]);
    setInput("");
  };

  return (
    <div className="mt-6">
      <h2 className="mb-3 text-xl font-semibold">Comments ({comments.length})</h2>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a comment..."
          className="flex-1 p-2 rounded-xl border"
        />
        <button
          onClick={addComment}
          className="px-4 py-2 text-white bg-red-500 rounded-xl hover:bg-red-600"
        >
          Post
        </button>
      </div>

      <ul className="space-y-3">
        {comments.map((c, i) => (
          <li
            key={i}
            className="p-3 text-gray-800 bg-gray-50 rounded-xl shadow-sm border"
          >
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}
