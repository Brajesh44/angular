import { FormGroup, Validators } from '@angular/forms';
import { form } from '@angular/forms/signals';

/**
 * Validates a reactive form and throws an exception if invalid
 * @param form - FormGroup to validate
 * @param friendly - Optional flag to use alert instead of throwing
 */
// export class FormValidator {

//   export function Validates(form: FormGroup, friendly: boolean = false) void {
//   const inputValidates: Object.keys.(form.controls).filter(key => form.comtrols[keys].invalid)

//     ])
//   }

//   }

// shared/form-validator.ts

/**
 * Validates a reactive form and throws an exception if invalid
 * @param form - FormGroup to validate
 * @param friendly - Optional flag to use alert instead of throwing
 */
export function validateForm(form: FormGroup, friendly: boolean = false): void {
  const invalidFields = Object.keys(form.controls).filter((key) => form.controls[key].invalid);

  if (invalidFields.length > 0) {
    const message = `Invalid fields: ${invalidFields.join(', ')}`;

    if (friendly) {
      alert(message);
    } else {
      throw new Error(message);
    }
  }
}

export function requiredField(defaultValue: any = '') {
  return [defaultValue, Validators.required];
}

export function optionalField(defaultValue: any = '') {
  return [defaultValue];
}
export function minValueField(defaultValue: number = 0, min: number) {
  return [defaultValue, Validators.min(min)];
}
