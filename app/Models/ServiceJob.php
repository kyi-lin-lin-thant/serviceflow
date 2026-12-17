<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Enums\ServiceJobStatus;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ServiceJob extends Model
{
    protected $fillable = [
        'booking_id',
        'status',
        'started_at',
        'completed_at',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'status' => ServiceJobStatus::class,
            'started_at' => 'datetime',
            'completed_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<Booking, $this>
     */
    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class);
    }

    /**
     * @return HasMany<JobAssignment, $this>
     */
    public function jobAssignments(): HasMany
    {
        return $this->hasMany(JobAssignment::class, 'job_id');
    }
}
