//src/components/admin/categories/category-form.tsx
"use client";

import { useState, useTransition } from "react";
import { createCategoryAction, updateCategoryAction } from "@/actions/categories";
import { notify } from "@/lib/notify";
import { Spinner } from "@/components/ui/spinner";
import { inputClass, primaryButton, secondaryButton } from "@/components/ui/styles";
import type { ImageInfo } from "@/lib/media";
import { ImageField, type AspectOption } from "@/components/admin/dishes/image-field";
import type { CategoryRow } from "./types";

// 3:4 (vertical) es la recomendada: se ve completa a la derecha en pantallas anchas
// y en el teléfono se muestra cuadrada recortando solo un poco arriba y abajo.
const CATEGORY_ASPECTS: AspectOption[] = [
  { label: "3:4 (recomendada)", value: 3 / 4 },
  { label: "1:1", value: 1 },
  { label: "4:3", value: 4 / 3 },
];

export function CategoryForm({
  category,
  onDone,
  onCancel,
}: {
  category?: CategoryRow;
  onDone: () => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(category?.name ?? "");
  const [description, setDescription] = useState(category?.description ?? "");
  const [active, setActive] = useState(category?.active ?? true);
  const [image, setImage] = useState<ImageInfo | null>(category?.image ?? null);
  const [pending, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const imageId = image?.id ?? null;
    startTransition(async () => {
      const result = category
        ? await updateCategoryAction({ id: category.id, name, description, active, imageId })
        : await createCategoryAction({ name, description, active, imageId });
      if (notify(result)) onDone();
    });
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label htmlFor="c-name" className="block text-sm font-medium">
          Nombre
        </label>
        <input
          id="c-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          maxLength={60}
          placeholder="Ej: Entradas"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="c-description" className="block text-sm font-medium">
          Descripción <span className="font-normal text-neutral-500">(opcional)</span>
        </label>
        <textarea
          id="c-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          maxLength={200}
          placeholder="Ej: Para comenzar"
          className={inputClass}
        />
      </div>

      <ImageField
        label="Foto de la categoría (opcional)"
        hint="Se muestra en todos los temas si «Mostrar fotos de las categorías» está activado en Apariencia: cuadrada en el teléfono y alta a la derecha de los platos en pantallas anchas. Para que se vea nítida: foto de al menos 1200 px, recorte 3:4, con el plato centrado y buena luz."
        aspects={CATEGORY_ASPECTS}
        previewWidth="w-32"
        value={image}
        onChange={setImage}
      />

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={active}
          onChange={(e) => setActive(e.target.checked)}
          className="h-4 w-4"
        />
        Visible en el menú
      </label>

      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onCancel} disabled={pending} className={secondaryButton}>
          Cancelar
        </button>
        <button type="submit" disabled={pending} className={primaryButton}>
          {pending && <Spinner className="h-4 w-4" />}
          {category ? "Guardar cambios" : "Crear categoría"}
        </button>
      </div>
    </form>
  );
}