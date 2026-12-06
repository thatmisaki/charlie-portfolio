import type { CarouselNavigateEventDetail } from "#types";

export default class CarouselElement extends HTMLElement {
  protected items: HTMLElement[] = [];

  protected index: number | null = null;

  public constructor() {
    super();
  }

  public connectedCallback() {
    this.addEventListener("click", this.handleDispatch);

    this.items = [
      ...this.querySelectorAll<HTMLElement>('[data-slot="carousel-track"] > *'),
    ];

    this.select(0);
  }

  public disconnectedCallback() {
    this.removeEventListener("click", this.handleDispatch);

    this.items = [];
  }

  public select(index: number) {
    this.index = index;

    this.items.forEach((item, itemIndex) => {
      if (index === itemIndex) {
        item.dataset.selected = "";
      } else {
        delete item.dataset.selected;
      }
    });
  }

  protected handleDispatch = (event: PointerEvent) => {
    if (this.index == null || !(event.target instanceof HTMLElement)) return;

    const source =
      event.target.closest('image-carousel [data-slot="carousel-prev"]') ??
      event.target.closest('image-carousel [data-slot="carousel-next"]');

    if (!(source instanceof HTMLElement)) return;

    const targetIndex =
      source.dataset.slot === "carousel-prev" ? this.index - 1 : this.index + 1;

    if (targetIndex < 0 || targetIndex >= this.items.length) return;

    event.preventDefault();

    const cancelled = !this.dispatchEvent(
      new CustomEvent<CarouselNavigateEventDetail>("image-carousel:navigate", {
        bubbles: true,
        cancelable: true,

        detail: {
          sourceElem: this.items[this.index],
          targetElem: this.items[targetIndex],

          sourceIndex: this.index,
          targetIndex,
        },
      }),
    );

    if (!cancelled) {
      this.select(targetIndex);
    }
  };
}
