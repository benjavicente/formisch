import { createForm, Field, Form } from '@formisch/solid';
import { createResource, Show } from 'solid-js';
import * as v from 'valibot';
import { FormFooter, FormHeader, TextInput, Title } from '~/components';

type Profile = {
  name: string;
};

type NameFormProps = {
  name: string;
};

const NameSchema = v.object({
  name: v.pipe(
    v.string('Please enter your name.'),
    v.nonEmpty('Please enter your name.')
  ),
});

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function NameForm(props: NameFormProps) {
  const nameForm = createForm({
    schema: NameSchema,
    // In solid 2.0, you should not read values from props directly in the body,
    // since it might be an async value that is not ready yet to be read.
    // https://github.com/solidjs/solid/blob/next/documentation/solid-2.0/01-reactivity-batching-effects.md#strict-top-level-access-new-in-20
    initialInput: { name: props.name },
  });

  return (
    <Form
      of={nameForm}
      class="space-y-12 md:space-y-14 lg:space-y-16"
      onSubmit={() => { }}
    >
      <FormHeader of={nameForm} heading="Resource name form" />

      <Field of={nameForm} path={['name']}>
        {(field) => (
          <TextInput
            {...field.props}
            input={field.input}
            errors={field.errors}
            type="text"
            label="Name"
            placeholder="Ada Lovelace"
            required
          />
        )}
      </Field>

      <FormFooter of={nameForm} />
    </Form>
  );
}

export default function ResourceNamePage() {
  const [profile] = createResource<Profile>(async () => {
    await wait(1000);
    return { name: 'Ada Lovelace' };
  });

  return (
    <>
      <Title>Resource name form</Title>
      <Show
        when={profile()}
        fallback={
          <div class="px-8 py-12 text-lg text-slate-600 dark:text-slate-400">
            Loading profile...
          </div>
        }
      >
        {(profile) => <NameForm name={profile().name} />}
      </Show>
    </>
  );
}
