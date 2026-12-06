declare global {
  interface DocumentEventMap {
    "image-carousel:navigate": CarouselNavigateEvent;
  }
}

export type CarouselNavigateEvent = CustomEvent<CarouselNavigateEventDetail>;

export interface CarouselNavigateEventDetail {
  sourceElem: HTMLElement;
  targetElem: HTMLElement;

  sourceIndex: number;
  targetIndex: number;
}
