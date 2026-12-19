import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, RouterOutlet, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { provideFakeTransloco } from './testing/fake-transloco';

@Component({ imports: [RouterOutlet], template: '<router-outlet />' })
class Host {}

describe('routes', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Host],
      providers: [provideRouter(routes), provideFakeTransloco()],
    }).compileComponents();
    harness = await RouterTestingHarness.create();
  });

  it('should show the home page at the root URL', async () => {
    await harness.navigateByUrl('/');
    expect(harness.routeNativeElement?.tagName.toLowerCase()).toBe('app-home-section');
  });

  it('should show the hero section at /hero', async () => {
    await harness.navigateByUrl('/hero');
    expect(harness.routeNativeElement?.tagName.toLowerCase()).toBe('app-hero-section');
  });

  it('should send unknown URLs to /home', async () => {
    await harness.navigateByUrl('/esto-no-existe');
    expect(TestBed.inject(Router).url).toBe('/home');
    expect(harness.routeNativeElement?.tagName.toLowerCase()).toBe('app-home-section');
  });
});
