declare module "simplelightbox" {
  interface SimpleLightboxOptions {
    captions?: boolean;
    captionsData?: string;
    captionDelay?: number;
    close?: boolean;
    showCounter?: boolean;
    fileExt?: string | false;
    animationSlide?: boolean;
    animationSpeed?: number;
    widthRatio?: number;
    heightRatio?: number;
    scaleImageToRatio?: boolean;
    disableRightClick?: boolean;
    disableScroll?: boolean;
    alertError?: boolean;
    alertErrorMessage?: string;
    additionalHtml?: string | false;
    history?: boolean;
    throttleInterval?: number;
    doubleTapZoom?: number;
    maxZoom?: number;
    htmlClass?: string;
    rtl?: boolean;
    fixedClass?: string;
    fadeSpeed?: number;
    uniqueImages?: boolean;
    focus?: boolean;
    scrollZoom?: boolean;
    scrollZoomFactor?: number;
    download?: boolean;
  }

  export default class SimpleLightbox {
    constructor(selector: string, options?: SimpleLightboxOptions);
    refresh(): void;
    open(): void;
    next(): void;
    prev(): void;
    destroy(): void;
    on(event: string, callback: (e: Event) => void): SimpleLightbox;
    off(event: string): SimpleLightbox;
  }
}
