import {Input} from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PropertyType } from "@/types"
import { Controller, FieldPath, Control, FieldErrors } from "react-hook-form"
import { useFormContext } from "react-hook-form"

const CustomInput = (props: React.InputHTMLAttributes<HTMLInputElement> & {rules: object }) => {
    const {
        control,
        formState: { errors },
      } = useFormContext<PropertyType>(); 
    return (
        <div className="flex flex-col gap-3">
            <Label>{props.placeholder}</Label>
            <Controller
                control={control}
                rules={props.rules}
                render={({ field: { onChange, onBlur, value } }) => (
                <Input {...props} className="border  border-primary" onChange={onChange} onBlur={onBlur} value={value}/>
                )}
                name={props.name as FieldPath<PropertyType>}
            />
            {errors[props.name as FieldPath<PropertyType>] && <p className="text-red-500">{errors[props.name as FieldPath<PropertyType>]?.message}</p>}
        </div>
    )
}
export default CustomInput
