<?php

namespace App\Http\Requests\Booking;

use App\Enums\UserRole;
use App\Models\Booking;
use App\Rules\ValidBookingUpdateDateTime;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class UpdateBookingWebRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user()?->role === UserRole::MANAGER;
    }

    public function rules(): array
    {
        return [
            'customer_id' => [
                'sometimes',
                'required',
                'integer',
                Rule::exists('users', 'id')
                    ->where('role', UserRole::CUSTOMER->value)
                    ->whereNull('deleted_at'),
            ],
            'service_id' => [
                'sometimes',
                'required',
                'integer',
                'exists:services,id',
            ],
            'booking_date' => [
                'sometimes',
                'required',
                'date',
                'after_or_equal:today',
            ],
            'booking_time' => [
                'sometimes',
                'required',
                'date_format:H:i',
            ],
            'address' => [
                'sometimes',
                'required',
                'string',
                'max:255',
            ],
            'notes' => [
                'sometimes',
                'nullable',
                'string',
            ],
        ];
    }

    protected function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            if ($validator->errors()->isNotEmpty()) {
                return;
            }

            if (! $this->has('booking_date')&& ! $this->has('booking_time')) {
                return;
            }

            $booking = $this->route('booking');

            if (! $booking instanceof Booking) {
                return;
            }

            $rule = new ValidBookingUpdateDateTime($booking);
            $message = $rule->getErrorMessage();

            if ($message !== null) {
                $field = $this->has('booking_date')
                    ? 'booking_date'
                    : 'booking_time';

                $validator->errors()->add($field, $message);
            }
        });
    }
}
