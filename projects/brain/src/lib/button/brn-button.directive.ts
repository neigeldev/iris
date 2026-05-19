import { booleanAttribute, computed, Directive, ElementRef, inject, input } from '@angular/core';

/**
 * Headless button primitive. Adds accessibility + interaction semantics to a
 * native `<button>` or `<a>` element without any styling. Compose with a
 * styled wrapper (e.g. HlmButtonDirective) via `hostDirectives`.
 *
 * - Polymorphic: works on `<button>` and `<a>`.
 * - `disabled` and `loading` both block activation; `loading` additionally
 *   sets `aria-busy="true"` so AT can announce in-flight work.
 * - Anchors get `aria-disabled` + `tabindex="-1"` instead of the (non-existent)
 *   native `disabled` attribute when disabled.
 */
@Directive({
  selector: 'button[brnBtn], a[brnBtn]',
  exportAs: 'brnBtn',
  host: {
    '[attr.aria-disabled]': 'ariaDisabledAttr()',
    '[attr.aria-busy]': 'loading() ? "true" : null',
    '[attr.disabled]': 'nativeDisabledAttr()',
    '[attr.data-state]': 'state()',
    '[attr.data-disabled]': 'isDisabled() ? "" : null',
    '[attr.tabindex]': 'tabIndexAttr()',
    '(click)': '_onActivationEvent($event)',
    '(keydown.space)': '_onAnchorSpace($event)',
  },
})
export class BrnButtonDirective {
  private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly _isAnchor = this._host.nativeElement.tagName === 'A';

  readonly disabled = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });

  readonly isDisabled = computed(() => this.disabled() || this.loading());

  readonly state = computed<'idle' | 'disabled' | 'loading'>(() => {
    if (this.loading()) return 'loading';
    if (this.disabled()) return 'disabled';
    return 'idle';
  });

  protected readonly nativeDisabledAttr = computed(() =>
    !this._isAnchor && this.isDisabled() ? '' : null,
  );

  protected readonly ariaDisabledAttr = computed(() =>
    this.isDisabled() ? 'true' : null,
  );

  protected readonly tabIndexAttr = computed(() =>
    this._isAnchor && this.isDisabled() ? -1 : null,
  );

  protected _onActivationEvent(event: Event): void {
    if (this.isDisabled()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }

  protected _onAnchorSpace(event: Event): void {
    if (!this._isAnchor) return;
    event.preventDefault();
    if (!this.isDisabled()) {
      this._host.nativeElement.click();
    }
  }
}
