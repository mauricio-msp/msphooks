import { Fragment } from 'react'

export function HookName({ name }: { name: string }) {
  return name.split(/(?=[A-Z])/).map((part, index) => (
    <Fragment key={part}>
      {index > 0 ? <wbr /> : null}
      {part}
    </Fragment>
  ))
}
