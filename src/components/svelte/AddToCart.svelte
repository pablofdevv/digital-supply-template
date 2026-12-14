<script lang="ts">
  import { addToCart } from '@/lib/cart';

  interface Option { id: string; name: string; priceCents: number; priceLabel: string }
  interface Props {
    slug: string;
    productName: string;
    options: Option[];
    inStock: boolean;
    addLabel: string;
    soldOutLabel: string;
    variantLabel: string;
  }
  let { slug, productName, options, inStock, addLabel, soldOutLabel, variantLabel }: Props = $props();

  let selectedId = $state(options[0]?.id ?? '');
  const selected = $derived(options.find((o) => o.id === selectedId) ?? options[0]);

  const add = () => {
    if (!selected) return;
    addToCart({
      variantId: selected.id,
      productSlug: slug,
      name: productName,
      variantName: selected.name,
      priceCents: selected.priceCents,
    });
  };
</script>

<div class="product__info">
  <div class="variants" role="group" aria-label={variantLabel}>
    {#each options as option (option.id)}
      <button class="chip" type="button" aria-pressed={option.id === selectedId} onclick={() => (selectedId = option.id)}>
        {option.name} · {option.priceLabel}
      </button>
    {/each}
  </div>
  <p class="product__price">{selected?.priceLabel}</p>
  <button class="btn btn--primary" type="button" disabled={!inStock} onclick={add}>
    {inStock ? addLabel : soldOutLabel}
  </button>
</div>
