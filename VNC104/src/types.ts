/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Artifact {
  id: string;
  name: string;
  gridTitle?: string;
  engName: string;
  category: string;
  tags: string[];
  icon: string; // SVG path
  shortDesc: string;
  fullDesc: string;
  origin: string; // Origin region
  historicalQuote: string;
  restorationStatus: string;
  imageUrl?: string;
}

export interface Tribute {
  id: string;
  name: string;
  message: string;
  date: string;
  candles: number;
}

export interface TimelineItem {
  year: number;
  title: string;
  sub: string;
  desc: string;
}
