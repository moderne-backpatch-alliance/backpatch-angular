template: function MyComponent_Template(rf, ctx) {
  …
  if (rf & 2) {
    i0.ɵɵproperty("innerHtml", ctx.evil, i0.ɵɵsanitizeHtml);
    i0.ɵɵadvance();
    i0.ɵɵproperty("href", ctx.evil, i0.ɵɵsanitizeResourceUrl);
    i0.ɵɵadvance();
    i0.ɵɵattribute("style", ctx.evil, i0.ɵɵsanitizeStyle);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx.evil, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance();
    i0.ɵɵproperty("sandbox", ctx.evil, i0.ɵɵvalidateAttribute);
    i0.ɵɵadvance();
    i0.ɵɵpropertyInterpolate2("href", "", ctx.evil, "", ctx.evil, "", i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance();
    i0.ɵɵattributeInterpolate2("style", "", ctx.evil, "", ctx.evil, "", i0.ɵɵsanitizeStyle);
    i0.ɵɵadvance();
    i0.ɵɵtwoWayProperty("innerHTML", ctx.evil, i0.ɵɵsanitizeHtml);
    i0.ɵɵadvance();
    i0.ɵɵtwoWayProperty("innerHTML", ctx.evil, i0.ɵɵsanitizeHtml);
    i0.ɵɵadvance();
    i0.ɵɵtwoWayProperty("srcdoc", ctx.evil, i0.ɵɵsanitizeHtml);
    i0.ɵɵadvance();
    i0.ɵɵtwoWayProperty("srcdoc", ctx.evil, i0.ɵɵsanitizeHtml);
    i0.ɵɵadvance();
    i0.ɵɵtwoWayProperty("src", ctx.evil, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance();
    i0.ɵɵtwoWayProperty("src", ctx.evil, i0.ɵɵsanitizeResourceUrl);
    i0.ɵɵadvance();
    i0.ɵɵtwoWayProperty("data", ctx.evil, i0.ɵɵsanitizeResourceUrl);
    i0.ɵɵadvance();
    i0.ɵɵtwoWayProperty("href", ctx.evil, i0.ɵɵsanitizeResourceUrl);
    i0.ɵɵadvance();
    i0.ɵɵtwoWayProperty("sandbox", ctx.evil, i0.ɵɵvalidateAttribute);
  }
}
