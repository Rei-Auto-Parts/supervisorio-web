import { act, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { buildDependencies } from '../../../../infra/init/dependencies.init';
import { WebEntry } from '../../../../infra/web/web-entry';
import { FakePanelClient } from '../../../support/fake-panel-client';

it('deve montar a aplicacao no elemento recebido', async () => {
  const container = document.createElement('div');
  document.body.append(container);
  act(() => new WebEntry(buildDependencies(new FakePanelClient())).run(container));
  expect(await screen.findByText('Rei Auto Parts | Supervisório')).toBeInTheDocument();
});
