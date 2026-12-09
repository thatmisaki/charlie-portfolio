import tailwindcssStyles from "#styles/Gallery.css?inline";

import StyleObserver from "style-observer";

const tailwindcssSheet = new CSSStyleSheet();

tailwindcssSheet.replaceSync(tailwindcssStyles);

export default class GalleryElement extends HTMLElement {
  protected supportsGridLanes = false;

  protected root?: ShadowRoot;

  protected items: HTMLElement[] = [];

  protected numColumns = 1;

  protected mutationObserver?: MutationObserver;

  protected resizeObserver?: ResizeObserver;

  protected styleObserver?: StyleObserver;

  public constructor() {
    super();

    if (CSS.supports("display", "grid-lanes")) {
      this.supportsGridLanes = true;
      return;
    }

    this.root = this.attachShadow({ mode: "open", slotAssignment: "manual" });

    this.root.adoptedStyleSheets = [tailwindcssSheet];
  }

  public connectedCallback() {
    if (this.supportsGridLanes) return;

    const computedStyles = window.getComputedStyle(this);

    this.numColumns = Math.max(
      1,
      computedStyles.gridTemplateColumns
        .split(" ")
        .filter((col) => col !== "0px" && !col.startsWith("[")).length,
    );

    this.items = [...this.children].filter(
      (elem) => elem instanceof HTMLElement,
    );

    this.mutationObserver = new MutationObserver(() => {
      this.render();
    });

    this.resizeObserver = new ResizeObserver(() => {
      this.render();
    });

    this.styleObserver = new StyleObserver((records) => {
      for (const record of records) {
        switch (record.property) {
          case "grid-template-columns":
            this.numColumns = Math.max(
              1,
              record.value
                .split(" ")
                .filter((col) => col !== "0px" && !col.startsWith("[")).length,
            );
            this.render();
            break;
        }
      }
    });

    this.mutationObserver.observe(this, { childList: true });

    this.items.forEach((item) => this.resizeObserver?.observe(item));

    this.styleObserver.observe(this, ["grid-template-columns"]);

    this.dataset.connected = "";

    this.render();
  }

  public disconnectedCallback() {
    this.mutationObserver?.disconnect();
    this.resizeObserver?.disconnect();
    this.styleObserver?.unobserve(this, ["grid-template-columns"]);
  }

  protected render() {
    if (this.root == undefined) return;

    const columnMetas = Array.from({ length: this.numColumns }, (_, index) => ({
      index,
      items: [] as HTMLElement[],
      height: 0,
    }));

    for (const item of this.items) {
      const shortestColumnMeta = columnMetas.reduce((prev, next) =>
        next.height < prev.height ? next : prev,
      );

      const height = item.getBoundingClientRect().height;

      columnMetas[shortestColumnMeta.index].items.push(item);
      columnMetas[shortestColumnMeta.index].height += height;
    }

    const columnElems = columnMetas.map((column) => {
      const columnElem = document.createElement("div");
      const columnSlot = document.createElement("slot");

      columnSlot.assign(...column.items);

      columnElem.appendChild(columnSlot);

      columnElem.dataset.role = "column";

      return columnElem;
    });

    this.root.replaceChildren(...columnElems);
  }
}
