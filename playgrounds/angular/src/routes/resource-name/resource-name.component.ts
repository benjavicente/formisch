import { Component, input, resource, type OnInit } from '@angular/core';
import {
  FormischField,
  FormischForm,
  injectForm,
  reset,
} from '@formisch/angular';
import * as v from 'valibot';
import { FormFooterComponent } from '../../components/form-footer.component.ts';
import { FormHeaderComponent } from '../../components/form-header.component.ts';
import { TextInputComponent } from '../../components/text-input.component.ts';

interface Profile {
  name: string;
}

const NameSchema = v.object({
  name: v.pipe(
    v.string('Please enter your name.'),
    v.nonEmpty('Please enter your name.')
  ),
});

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

@Component({
  selector: 'app-resource-name-form',
  standalone: true,
  imports: [
    FormischForm,
    FormischField,
    FormHeaderComponent,
    FormFooterComponent,
    TextInputComponent,
  ],
  template: `
    <form
      [formischForm]="form"
      (formischSubmit)="handleSubmit()"
      class="space-y-12 md:space-y-14 lg:space-y-16"
    >
      <app-form-header [form]="form" heading="Resource name form" />

      <ng-container *formischField="['name'] of form; let field">
        <app-text-input
          [field]="field"
          type="text"
          label="Name"
          placeholder="Ada Lovelace"
          [required]="true"
        />
      </ng-container>

      <app-form-footer [form]="form" />
    </form>
  `,
})
class ResourceNameFormComponent {
  readonly name = input.required<string>();

  readonly form = injectForm({
    schema: NameSchema,
    // In angular, you should not read values from signals directly in the body,
    // since it might be a input signal and input signals are not ready before init.
    // https://angular.dev/errors/NG0950
    initialInput: { name: this.name() },
    // initialInput: { name: '' },
  });

  // ngOnInit(): void {
  //   reset(this.form, { initialInput: { name: this.name() } });
  // }

  handleSubmit(): void { }
}

@Component({
  selector: 'app-resource-name',
  standalone: true,
  imports: [ResourceNameFormComponent],
  template: `
    @if (profile.value(); as profile) {
      <app-resource-name-form [name]="profile.name" />
    } @else {
      <div class="px-8 py-12 text-lg text-slate-600 dark:text-slate-400">
        Loading profile...
      </div>
    }
  `,
})
export class ResourceNameComponent {
  readonly profile = resource<Profile, unknown>({
    loader: async () => {
      await wait(1000);
      return { name: 'Ada Lovelace' };
    },
  });
}
