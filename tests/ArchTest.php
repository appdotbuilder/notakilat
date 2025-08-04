<?php

use Symfony\Component\Finder\Finder;

arch()->preset()->php()->ignoring(['dd', 'dump']);

arch()->preset()->laravel();
arch()->preset()->relaxed();
arch()->preset()->security()->ignoring(['array_rand', 'parse_str', 'mt_rand', 'uniqid', 'sha1']);

arch('annotations')
    ->expect('App')
    ->toUseStrictEquality()
    ->toHavePropertiesDocumented()
    ->toHaveMethodsDocumented();

arch('feature tests should extend TestCase')
    ->expect('Tests\\Feature')
    ->toBeClasses()
    ->toExtend('Tests\\TestCase');

arch('unit tests should extend TestCase')
    ->expect('Tests\\Unit')
    ->toBeClasses()
    ->toExtend('Tests\\TestCase');
