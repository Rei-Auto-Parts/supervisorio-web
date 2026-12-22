import { PanelClient } from '../../adapters/clients/panel.client';
import { WebEntry } from '../web/web-entry';
import { buildDependencies } from './dependencies.init';

export function buildWebEntry(): WebEntry {
  return new WebEntry(buildDependencies(new PanelClient()));
}
