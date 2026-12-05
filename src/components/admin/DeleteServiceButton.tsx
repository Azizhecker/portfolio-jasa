
"use client";

import { useActionState } from "react";
import { Trash2, LoaderCircle } from "lucide-react";

import {
  deleteService,
} from "@/app/admin/(protected)/services/actions";

interface DeleteServiceButtonProps {
  id: number;
  title: string;
}

export default function DeleteServiceButton({
  id,
  title,
}: DeleteServiceButtonProps) {
  const [state, formAction, pending] =
    useActionState(deleteService, {
      error: "",
    });

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        const confirmed = window.confirm(
          `Yakin ingin menghapus layanan "${title}"?`
        );

        if (!confirmed) {
          event.preventDefault();
        }
      }}
    >
      <input
        type="hidden"
        name="id"
        value={id}
      />

      <button
        type="submit"
        disabled={pending}
        title="Hapus layanan"
        aria-label={`Hapus ${title}`}
        className="rounded-lg bg-red-500/10 p-3 text-red-400 hover:bg-red-500/20 disabled:opacity-50"
      >
        {pending ? (
          <LoaderCircle
            size={17}
            className="animate-spin"
          />
        ) : (
          <Trash2 size={17} />
        )}
      </button>

      {state.error && (
        <p
          role="alert"
          className="mt-2 max-w-56 text-xs leading-relaxed text-red-400"
        >
          {state.error}
        </p>
      )}
    </form>
  );
}
