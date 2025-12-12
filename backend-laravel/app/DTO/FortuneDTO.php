<?php

namespace App\DTO;

class FortuneDTO
{
    public $id;
    public $message;
    public $language;

    public function __construct($id, $message, $language = 'es')
    {
        $this->id = $id;
        $this->message = $message;
        $this->language = $language;
    }
}
 