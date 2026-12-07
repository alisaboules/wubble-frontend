import { Suspense } from 'react';
import { ConfirmEmailChange } from './ConfirmEmail';

export default function Page() {
  return (
    <Suspense>
      <ConfirmEmailChange />
    </Suspense>
  );
}