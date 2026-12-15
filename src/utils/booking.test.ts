import test from 'node:test';
import assert from 'node:assert/strict';
import { FLASH_DESIGNS, GALLERY_ITEMS, WHATSAPP_CONTACTS } from '../data/studio';
import {
  buildWhatsAppUrl,
  createInitialBookingState,
  filterFlashDesigns,
  filterGalleryItems,
  formatBookingWhatsAppMessage,
  mapCompletedWorkToBookingDefaults,
  mapFlashDesignToBookingDefaults,
  mapGalleryItemToBookingDefaults,
  mapServiceToBookingDefaults,
  toInternationalWhatsAppNumber,
  validateBookingForm,
} from './booking';

test('normalizes South African local WhatsApp numbers to +27 digits', () => {
  assert.equal(toInternationalWhatsAppNumber('0751328404'), '27751328404');
  assert.equal(toInternationalWhatsAppNumber('082 779 2206'), '27827792206');
  assert.equal(toInternationalWhatsAppNumber('+27 82 779 2206'), '27827792206');
});

test('validates required booking fields and rejects past dates', () => {
  const blank = createInitialBookingState();
  const errors = validateBookingForm(blank, '2026-12-15');
  assert.ok(errors.customerName);
  assert.ok(errors.whatsappNumber);
  assert.ok(errors.preferredDate);

  const pastDateState = {
    ...blank,
    customerName: 'Thabo Mokoena',
    whatsappNumber: '0751328404',
    preferredDate: '2026-12-10',
  };
  const pastErrors = validateBookingForm(pastDateState, '2026-12-15');
  assert.equal(pastErrors.customerName, undefined);
  assert.equal(pastErrors.whatsappNumber, undefined);
  assert.equal(pastErrors.preferredDate, 'Preferred date cannot be in the past.');

  const validState = {
    ...pastDateState,
    preferredDate: '2026-12-20',
  };
  const noErrors = validateBookingForm(validState, '2026-12-15');
  assert.deepEqual(noErrors, {});
});

test('builds properly encoded WhatsApp booking URLs for both business numbers', () => {
  const form = {
    ...createInitialBookingState(),
    customerName: 'Naledi Khumalo',
    whatsappNumber: '082 111 2233',
    preferredDate: '2026-12-22',
    description: 'Lion and compass motif on outer forearm',
  };

  const url1 = buildWhatsAppUrl(WHATSAPP_CONTACTS[0].rawNumber, form);
  const url2 = buildWhatsAppUrl(WHATSAPP_CONTACTS[1].rawNumber, form);

  assert.ok(url1.startsWith('https://wa.me/27751328404?text='));
  assert.ok(url2.startsWith('https://wa.me/27827792206?text='));

  const message = formatBookingWhatsAppMessage(form);
  assert.match(message, /Naledi Khumalo/);
  assert.match(message, /082 111 2233/);
  assert.match(message, /Lion and compass motif/);
});

test('filters gallery items accurately by category', () => {
  assert.equal(filterGalleryItems(GALLERY_ITEMS, 'All').length, 5);
  const portraits = filterGalleryItems(GALLERY_ITEMS, 'Portraits');
  assert.equal(portraits.length, 1);
  assert.equal(portraits[0].id, 'portrait-elder');

  const sleeves = filterGalleryItems(GALLERY_ITEMS, 'Sleeves');
  assert.equal(sleeves.length, 1);
  assert.equal(sleeves[0].id, 'sleeve-baroque');
});

test('maps selected service and gallery piece into booking form defaults', () => {
  const halfSleeve = mapServiceToBookingDefaults('half-sleeve');
  assert.equal(halfSleeve.preferredStyle, 'Sleeve Tattoos');
  assert.equal(halfSleeve.approximateSize, 'Half Sleeve (From R600)');

  const fullBack = mapServiceToBookingDefaults('full-back');
  assert.equal(fullBack.approximateSize, 'Full Back (From R5,000)');

  const galleryPortrait = mapGalleryItemToBookingDefaults('portrait-elder');
  assert.equal(galleryPortrait.preferredStyle, 'Portrait Tattoos');
  assert.equal(galleryPortrait.approximateSize, 'Portraits (From R2,000)');
});

test('filters flash and stencil designs accurately by category', () => {
  assert.equal(filterFlashDesigns(FLASH_DESIGNS, 'All Designs').length, 8);
  const warriors = filterFlashDesigns(FLASH_DESIGNS, 'Mythology & Warriors');
  assert.equal(warriors.length, 2);
  const anime = filterFlashDesigns(FLASH_DESIGNS, 'Anime & Illustration');
  assert.equal(anime.length, 1);
  assert.equal(anime[0].id, 'flash-shinobi-crows');
});

test('maps selected flash design into booking form fields including description reference', () => {
  const mapped = mapFlashDesignToBookingDefaults('flash-compass-travel');
  assert.equal(mapped.preferredStyle, 'Sleeve Tattoos');
  assert.equal(mapped.placement, 'Half Sleeve');
  assert.equal(mapped.approximateSize, 'Half Sleeve (From R600)');
  assert.match(mapped.description ?? '', /Compass, Coordinates & Globe/);
});

test('maps selected completed work piece into booking defaults', () => {
  const mapped = mapCompletedWorkToBookingDefaults('work-tiger-full-back');
  assert.equal(mapped.preferredStyle, 'Black & Grey Realism');
  assert.equal(mapped.placement, 'Full Back');
  assert.equal(mapped.approximateSize, 'Full Back (From R5,000)');
  assert.match(mapped.description ?? '', /Roaring Tiger & Bamboo Full Back/);
});
