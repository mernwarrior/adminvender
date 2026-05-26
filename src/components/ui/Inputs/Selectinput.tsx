import React, { ChangeEvent } from 'react'
import MenuItem from '@mui/material/MenuItem'
import CustomTextField from 'src/@core/components/mui/text-field'

type Props = {
    label: string;
    defaultValue?: string;
    options: {
        value: string;
        label: string
    }[];
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
}
const Selectinput = (props: Props) => {
    const { label, defaultValue, options, onChange } = props;
    const id = crypto.randomUUID()
    
return (
        <div className='demo-space-x'>
            <CustomTextField select defaultValue={defaultValue} label={label} id={id} onChange={onChange}>
                {options?.map((op, key) => (<MenuItem value={op?.value} key={key}>{op?.label}</MenuItem>))}
            </CustomTextField>
        </div>
    )
}

export default Selectinput
