<?php

use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('immersive-room', function () {
    return true;
});
