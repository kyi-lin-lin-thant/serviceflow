<?php

namespace App\Http\Requests\Booking;

use App\Enums\UserRole;
use App\Rules\ValidBookingDateTime;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreBookingWebRequest extends FormRequest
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
                'required',
                'integer',
                Rule::exists('users', 'id')
                    ->where('role', UserRole::CUSTOMER->value)
                    ->whereNull('deleted_at'),
            ],
            'service_id' => [
                'required',
                'integer',
                'exists:services,id',
            ],
            'booking_date' => [
                'required',
                'date',
                'after_or_equal:today',
            ],
            'booking_time' => [
                'required',
                'date_format:H:i',
                new ValidBookingDateTime,
            ],
            'address' => [
                'required',
                'string',
                'max:255',
            ],
            'notes' => [
                'nullable',
                'string',
            ],
        ];
    }
}
