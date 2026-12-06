import type { CarouselNavigateEventDetail } from "#types";

export type CarouselAttribute =
  (typeof CarouselElement.observedAttributes)[number];

export default class CarouselElement extends HTMLElement {
  public static readonly observedAttributes = ["cycle"] as const;

  protected items: HTMLElement[] = [];

  protected index: number | null = null;

  protected doesCycle = false;

  public constructor() {
    super();
  }

  public attributeChangedCallback(
    _name: CarouselAttribute,
    prev: string | null,
    next: string | null,
  ) {
    if (prev == next) return;

    this.doesCycle = next == null ? false : true;

    this.setCycleAttributes();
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
    if (index < 0 || index >= this.items.length) return;

    this.index = index;

    this.items.forEach((item, itemIndex) => {
      if (this.index === itemIndex) {
        item.dataset.selected = "";
      } else {
        delete item.dataset.selected;
      }
    });

    this.setCycleAttributes();
  }

  protected setCycleAttributes() {
    if (this.index == null) return;

    const hasPrev = this.index > 0;

    const hasNext = this.index < this.items.length - 1;

    this.querySelectorAll<HTMLElement>(
      'image-carousel [data-slot="carousel-prev"]',
    ).forEach((elem) => {
      if (this.doesCycle || hasPrev) {
        elem.dataset.hasPrev = "";
      } else {
        delete elem.dataset.hasPrev;
      }
    });

    this.querySelectorAll<HTMLElement>(
      'image-carousel [data-slot="carousel-next"]',
    ).forEach((elem) => {
      if (this.doesCycle || hasNext) {
        elem.dataset.hasNext = "";
      } else {
        delete elem.dataset.hasNext;
      }
    });
  }

  protected handleDispatch = (event: PointerEvent) => {
    if (this.index == null || !(event.target instanceof HTMLElement)) return;

    const source =
      event.target.closest<HTMLElement>(
        'image-carousel [data-slot="carousel-prev"]',
      ) ??
      event.target.closest<HTMLElement>(
        'image-carousel [data-slot="carousel-next"]',
      );

    if (source == null) return;

    let targetIndex =
      source.dataset.slot === "carousel-prev" ? this.index - 1 : this.index + 1;

    if (targetIndex < 0) {
      if (!this.doesCycle) return;
      targetIndex = this.items.length - 1;
    }

    if (targetIndex >= this.items.length) {
      if (!this.doesCycle) return;
      targetIndex = 0;
    }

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
