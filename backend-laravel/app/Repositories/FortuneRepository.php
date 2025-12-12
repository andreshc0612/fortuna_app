<?php

namespace App\Repositories;

use App\DAO\FortuneDAO;

class FortuneRepository
{
    protected $dao;

    public function __construct(FortuneDAO $dao)
    {
        $this->dao = $dao;
    }

    public function getRandomFortune()
    {
        return $this->dao->getRandom();
    }
}
?>