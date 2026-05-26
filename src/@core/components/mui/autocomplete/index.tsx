import React, { ElementType, forwardRef } from 'react'
import Paper, { PaperProps } from '@mui/material/Paper'
import Autocomplete, { AutocompleteProps } from '@mui/material/Autocomplete'

const CustomAutocomplete = forwardRef(
  <
    T,
    Multiple extends boolean | undefined,
    DisableClearable extends boolean | undefined,
    FreeSolo extends boolean | undefined,
    ChipComponent extends ElementType
  >(
    props: AutocompleteProps<
      T,
      Multiple,
      DisableClearable,
      FreeSolo,
      ChipComponent
    >,
    ref: React.Ref<HTMLDivElement>
  ) => {
    return (
      <Autocomplete
        {...props}
        ref={ref}
        PaperComponent={(paperProps: PaperProps) => (
          <Paper
            {...paperProps}
            className="custom-autocomplete-paper"
          />
        )}
      />
    )
  }
)

export default CustomAutocomplete
