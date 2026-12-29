import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { TAROT_CARDS, TAROT_CATEGORIES, TAROT_INTERPRETATION_COUNT, TAROT_POSITIONS, getTarotInterpretation, drawTarot } from '../src/lib/tarot.js';

const metrics = {
  face_ratio: 1.18,
  left_eye_open: 0.21,
  right_eye_open: 0.2,
  left_eye_angle: 2.4,
  right_eye_angle: -1.8,
  nose_width: 0.24,
  mouth_width: 0.39
};

test('78장의 타로 카드가 구성되어 있다', () => {
  assert.equal(TAROT_CARDS.length, 78);
  assert.equal(TAROT_CARDS.filter(card => card.arcana === 'major').length, 22);
  assert.equal(TAROT_CARDS.filter(card => card.arcana === 'minor').length, 56);
  assert.equal(new Set(TAROT_CARDS.map(card => card.id)).size, 78);
});

test('5가지 운세 분야가 제공된다', () => {
  assert.deepEqual(Object.keys(TAROT_CATEGORIES), ['romance', 'money', 'study', 'relationship', 'overall']);
});

test('선택한 분야와 얼굴 특징값을 바탕으로 중복 없는 3장을 뽑는다', () => {
  for (const category of Object.keys(TAROT_CATEGORIES)) {
    const reading = drawTarot(metrics, category);
    assert.equal(reading.category.name, TAROT_CATEGORIES[category].name);
    assert.equal(reading.chosen.length, 3);
    assert.equal(new Set(reading.chosen.map(card => card.id)).size, 3);
    assert.ok(reading.chosen.every(card => typeof card.meaning === 'string' && card.meaning.length > 5));
    assert.ok(reading.chosen.every(card => typeof card.reversed === 'boolean'));
    assert.ok(reading.score >= 55 && reading.score <= 98);
  }
});

test('모든 카드 이미지가 프로젝트 내부에 포함되어 있고 정·역방향 해석이 있다', () => {
  assert.ok(TAROT_CARDS.every(card => card.image.startsWith('/images/tarot/')));
  assert.ok(TAROT_CARDS.every(card => existsSync(resolve('public', card.image.slice(1)))));
  assert.ok(existsSync(resolve('public/images/tarot/LICENSE.txt')));
  assert.ok(TAROT_CARDS.every(card => card.upright && card.reversed));
});


test('같은 얼굴 특징값과 같은 운세 분야는 항상 같은 카드와 방향을 반환한다', () => {
  for (const category of Object.keys(TAROT_CATEGORIES)) {
    const first = drawTarot(metrics, category);
    const second = drawTarot(metrics, category);
    assert.deepEqual(
      first.chosen.map(card => [card.id, card.reversed]),
      second.chosen.map(card => [card.id, card.reversed])
    );
    assert.equal(first.score, second.score);
    assert.deepEqual(first.chosen.map(card => card.meaning), second.chosen.map(card => card.meaning));
  }
});

test('얼굴 특징값이 같아도 운세 분야가 다르면 분야별로 별도 시드를 사용한다', () => {
  const romance = drawTarot(metrics, 'romance');
  const money = drawTarot(metrics, 'money');
  assert.notDeepEqual(romance.chosen.map(card => card.id), money.chosen.map(card => card.id));
});


test('78장 × 5개 카테고리 × 2방향 × 3개 위치의 해석 2,340개가 모두 준비되어 있다', () => {
  assert.equal(TAROT_INTERPRETATION_COUNT, 2340);
  for (const card of TAROT_CARDS) {
    for (const category of Object.keys(TAROT_CATEGORIES)) {
      for (const reversed of [false, true]) {
        for (const position of TAROT_POSITIONS) {
          const meaning = getTarotInterpretation(card.id, category, reversed, position.id);
          assert.ok(typeof meaning === 'string' && meaning.length > 30, `${card.id}/${category}/${reversed}/${position.id}`);
        }
      }
    }
  }
});

test('같은 카드라도 방향, 카테고리, 카드 위치가 달라지면 해석이 달라진다', () => {
  const card = TAROT_CARDS.find(item => item.id === 'wands-11');
  const uprightCurrent = getTarotInterpretation(card.id, 'money', false, 'current');
  const reversedCurrent = getTarotInterpretation(card.id, 'money', true, 'current');
  const uprightRomance = getTarotInterpretation(card.id, 'romance', false, 'current');
  const uprightComing = getTarotInterpretation(card.id, 'money', false, 'coming');
  const uprightAdvice = getTarotInterpretation(card.id, 'money', false, 'advice');
  assert.notEqual(uprightCurrent, reversedCurrent);
  assert.notEqual(uprightCurrent, uprightRomance);
  assert.notEqual(uprightCurrent, uprightComing);
  assert.notEqual(uprightCurrent, uprightAdvice);
});

test('실제 뽑힌 세 카드에는 각 위치에 맞는 카테고리별 해석이 연결된다', () => {
  const reading = drawTarot(metrics, 'money');
  assert.deepEqual(reading.chosen.map(card => card.positionId), ['current', 'coming', 'advice']);
  assert.ok(reading.chosen.every(card => card.meaning.length >= 20 && card.meaning.length <= 110));
  assert.ok(reading.chosen.every(card => !card.meaning.includes('금전운에서는')));
});
