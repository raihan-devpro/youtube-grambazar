import { createFormHook, createFormHookContexts  } from '@tanstack/react-form'
import { TsSubscribeButton, TsTextField } from './form-components'


export const {fieldContext,useFieldContext,formContext,useFormContext} = createFormHookContexts()


export const {useAppForm} = createFormHook({
  fieldComponents:{
      TsTextField,
  },
  formComponents:{
    TsSubscribeButton,
  },
  fieldContext,
  formContext,
})