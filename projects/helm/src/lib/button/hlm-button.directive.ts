import { computed, Directive, input } from '@angular/core';
import { BrnButtonDirective } from '@iris/brain/button';
import { hlm } from '../core/hlm';
import {
  buttonVariants,
  type ButtonSize,
  type ButtonVariant,
} from './hlm-button.variants';

/**
 * Styled button. Composes `BrnButtonDirective` (a11y + interaction) with
 * Tailwind variants. Used as a directive on a native `<button>` or `<a>`
 * so the consumer keeps full control over content projection and native
 * attributes (type, href, form, etc).
 *
 * @example
 * <button hlmBtn variant="outline" size="sm">Cancel</button>
 * <a hlmBtn variant="ghost" href="/docs">Docs</a>
 */
@Directive({
  selector: 'button[hlmBtn], a[hlmBtn]',
  exportAs: 'hlmBtn',
  hostDirectives: [
    {
      directive: BrnButtonDirective,
      inputs: ['disabled', 'loading'],
    },
  ],
  host: {
    '[class]': '_class()',
  },
})
export class HlmButtonDirective {
  readonly variant = input<ButtonVariant>('default');
  readonly size = input<ButtonSize>('md');
  readonly userClass = input<string>('', { alias: 'class' });

  protected readonly _class = computed(() =>
    hlm(
      buttonVariants({ variant: this.variant(), size: this.size() }),
      this.userClass(),
    ),
  );
}
