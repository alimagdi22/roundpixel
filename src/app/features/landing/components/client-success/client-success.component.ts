import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-client-success',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './client-success.component.html',
  styleUrls: ['./client-success.component.scss']
})
export class ClientSuccessComponent implements AfterViewInit {
  @ViewChild('sliderRef') sliderRef!: ElementRef<HTMLElement>;
  
  images = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBTf3HGgFT40QUL8567g4aOdrFRGN02NWPQKEOTDhhyyxVxlx-k7aQr86CWTOZ9mgQg0dztxKCjC3nH499-rkUlORzVx9kYv0oVkyXK00GdBuSZ4tcIpKcuCc1pD6b3010DuN9Azbutwk6b4atzyN5xY5aWRJfYdligkiW3xswPpe8jq1N8k4CmA5C_K6zIQw3lJEN3x1j6zE_w_eHfMLZPQJgcEb_C7vCwbsZS6FRUD7vCk_5NLfZqSEh3DCw1kTLjiNdzY3qDXcI',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBSWGNM5RamGMyM9MI4RB_S2_YmigNsIzieX-sz89e-IGeIVT_2xxMQf-2bOuXmRpIuzAM-fDxNIq7byZC5Hhi2GqnVSNUSXRNvwOAl6GoEWkvRxVRe5uEwmGJNKRngC0NVbqQ6Nda_LhRZ2IJUvY-jNR8OIUQXV_8xMf3cSMgdi2AvpSHZNhnoStvzqEzuhvnO6ktugyAH7zIWYAhZOgHGvUukgvKt4Ksxe2MbGkV6UUvYdJrBioG8awo-TuIIUdxuztjJKnhSP_A',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDYX2B8IpQkJsN4HOEclsj07gJmIfVHX2wlvVCR3-SJfRHIMXwWMgTlhWAUrDNCVNM8DIVqUy55Vsz8LHnndpeInsb-ZngSSWAovaYl0ZSc2OoiCiTIf5NBfUE_MxKA-zXW_yCVb11abbzyxSvr3S3RpShxwOZbyYV2RN2AOLfkIM3T19ciOCYhAMsoXqo9gNaIGrCtAolXXS28Pwg1mIc8kaPXlHWkBklObGMfOzV2hEzTz81EeyAkhxt9kK5BOvIuG80AaXSKOh0',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCU5G5KpkIB5TIIcuvNjGlqXXjVY3vkGGTCrSkIP6OhPHLQe9PycPJ8bwrkObHtrUg1wT5h1jV5lBXOuaTjV4Gx7BjrtL9aBA6OqXHaOmK6AYPaYlMZpIh2h3wKgFG64nw5aJJpz8AG-U2-px2Cu6p8_1AlfFZpHbktGu0D-J-mHbO2qdZQ3lwVCszy25g9RcHHmiEGEsmWEL-dXFMVz3V871EL2qzpqWnfPW0n0g2L98NISuPh4_NTHK5knUvtxJk5NKzOFLnKxcw',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDe60Au-xGhixIB26GIrhQZfH7_p5INvVd_eJzkiHTW3pnMnsXcRpYzy_3u-2Ez6YPIwsD8E8opIB9njohevhs_180ciorn_J7wb8QE0at0saUl9LmlGuyIj40JMG4ET26TSH1GH-0FG8BsdHQRX4kdw6o8qPK92o3puxf5Ut70wFbtO0YhTac9cPR6iHFkg9mchZoEHKDYZ4Kk9Fs_ikb6ES86--a8691R666dNqEv1WnZB23l_TzHhxkyfXnyBqfQBQjFSZ4D--E',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC3NNzBRqP-l8Rj0YZF-8wmO3meWWWTOj4SVVfeaPTuFx1Ane2fsGv0dmnTb3dW7hh8_BoJRtOhN_kzr7ItSM7VCCJ5x5xxEu-ycPvGL6HHlHceiW-cKnbS-sfOArTomVdPTvZUMuD37Lu37LVJ3_0VhfmM_5TtlZkDCIYOjHUqqJv5D0C2k8DVpx7eBnLDuLQoHspaLvdFQv2vlzNJHhYU7AVDP4Yj1mIwefoL-sncXTpXCxv7J_fLzgO27OeqD58rc4LZuvifOSc'
  ];

  currentIndex = 0;

  ngAfterViewInit() {
    this.sliderRef.nativeElement.addEventListener('scroll', this.updateIndex.bind(this));
  }

  updateIndex() {
    const el = this.sliderRef.nativeElement;
    const scrollLeft = el.scrollLeft;
    const width = el.clientWidth;
    // Calculate current block of images (assuming 2 per slide on mobile, 4 on desktop)
    this.currentIndex = Math.round(scrollLeft / width);
  }

  scrollTo(index: number) {
    const el = this.sliderRef.nativeElement;
    const width = el.clientWidth;
    el.scrollTo({ left: index * width, behavior: 'smooth' });
    this.currentIndex = index;
  }
}
