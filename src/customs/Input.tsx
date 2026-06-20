import {Input} from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CompanyFormProps } from "@/types"
import { Controller, FieldPath } from "react-hook-form"
import { useFormContext } from "react-hook-form"
import { get } from "react-hook-form";

const CustomInput = (props: React.InputHTMLAttributes<HTMLInputElement> & {
    rules: object }) => {
        
    const {
        control,
        formState: { errors },
      } = useFormContext<CompanyFormProps>(); 
      const error = get(errors, props.name || "");
    return (
        <div className="flex flex-col gap-3">
            <Label>{props.placeholder}</Label>
            <Controller
                control={control}
                rules={props.rules}
                render={({ field }) => (
                <Input {...field} {...props} 
                dir="rtl" className="border border-primary" />
                )}
                name={props.name as FieldPath<CompanyFormProps>}
            />
            {error && 
                <p className="text-red-500">{error?.message}</p>
            }
        </div>
    )
}
export default CustomInput
