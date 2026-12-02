import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { ThemeService } from './core/services/theme.service';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
  });

  it('should create the portfolio app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render Adam Jennings profile with 4+ YOE and Available for Work badge', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const text = compiled.textContent ?? '';

    expect(compiled.querySelector('.brand-name')?.textContent).toContain('ADAMJ335');
    expect(text).toContain('Adam Jennings');
    expect(text).toContain('4+ YOE');
    expect(text).toContain('AVAILABLE FOR WORK');
    expect(text).not.toMatch(/\b(Senior|Architect)\b/i);
  });

  it('should default to Dracula and support switching across all 12 themes', () => {
    const themeService = TestBed.inject(ThemeService);
    expect(themeService.activeTheme()).toBe('dracula');
    expect(themeService.themes.length).toBe(12);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dracula');

    themeService.setTheme('alucard');
    expect(themeService.activeTheme()).toBe('alucard');
    expect(document.documentElement.getAttribute('data-theme')).toBe('alucard');

    themeService.setTheme('catppuccin-mocha');
    expect(themeService.activeTheme()).toBe('catppuccin-mocha');
    expect(document.documentElement.getAttribute('data-theme')).toBe('catppuccin-mocha');
  });
});
