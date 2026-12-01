export function useReveal(options?: {
  rootMargin?: string;
  threshold?: number;
}) {
  const el = ref<HTMLElement | null>(null);
  const isIn = ref(false);

  onMounted(() => {
    const node = el.value;
    if (!node) {
      return;
    }

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      isIn.value = true;
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      isIn.value = true;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            isIn.value = true;
            observer.unobserve(entry.target);
          }
        }
      },
      {
        rootMargin: options?.rootMargin ?? "0px 0px -35% 0px",
        threshold: options?.threshold ?? 0.2,
      },
    );

    observer.observe(node);

    onBeforeUnmount(() => {
      observer.disconnect();
    });
  });

  return {
    el,
    isIn,
  };
}
