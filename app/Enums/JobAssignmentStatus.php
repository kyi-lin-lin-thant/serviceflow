<?php

namespace App\Enums;

enum JobAssignmentStatus: string
{
    case PENDING = 'pending';
    case ACCEPTED = 'accepted';
    case UNASSIGNED = 'unassigned';
}
