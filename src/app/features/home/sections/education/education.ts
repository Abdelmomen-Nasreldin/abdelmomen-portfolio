import { Component, ChangeDetectionStrategy } from '@angular/core';
import { EDUCATION } from '../../../../config/education.config';
import { SectionContainer } from '../../../../shared/ui/section-container/section-container';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';
@Component({
  selector: 'app-education',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionContainer, SectionHeading],
  template: `
    <app-section-container sectionId="education">
      <app-section-heading label="Education" heading="From engineering to computer science" />
      <div class="grid gap-8 md:grid-cols-3">
        @for (item of education; track item.title) {
          <div>
            <p class="text-sm font-medium text-accent">{{ item.period }}</p>
            <h3 class="mt-2 text-lg font-semibold">{{ item.title }}</h3>
            <p class="mt-1 text-sm text-text-tertiary">{{ item.institution }}</p>
            <p class="mt-3 leading-relaxed text-text-secondary">{{ item.detail }}</p>
          </div>
        }
      </div>
    </app-section-container>
  `,
})
export class EducationSection {
  protected readonly education = EDUCATION;
}
