import { MediaCheckEntity } from './media-check.models';
import {
  mediaCheckAdapter,
  MediaCheckPartialState,
  initialState,
} from './media-check.reducer';
import * as MediaCheckSelectors from './media-check.selectors';

describe('MediaCheck Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getMediaCheckId = (it: MediaCheckEntity) => it.id;
  const createMediaCheckEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as MediaCheckEntity);

  let state: MediaCheckPartialState;

  beforeEach(() => {
    state = {
      mediaCheck: mediaCheckAdapter.setAll(
        [
          createMediaCheckEntity('PRODUCT-AAA'),
          createMediaCheckEntity('PRODUCT-BBB'),
          createMediaCheckEntity('PRODUCT-CCC'),
        ],
        {
          ...initialState,
          selectedId: 'PRODUCT-BBB',
          error: ERROR_MSG,
          loaded: true,
        }
      ),
    };
  });

  describe('MediaCheck Selectors', () => {
    it('getAllMediaCheck() should return the list of MediaCheck', () => {
      const results = MediaCheckSelectors.getAllMediaCheck(state);
      const selId = getMediaCheckId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = MediaCheckSelectors.getSelected(state) as MediaCheckEntity;
      const selId = getMediaCheckId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getMediaCheckLoaded() should return the current "loaded" status', () => {
      const result = MediaCheckSelectors.getMediaCheckLoaded(state);

      expect(result).toBe(true);
    });

    it('getMediaCheckError() should return the current "error" state', () => {
      const result = MediaCheckSelectors.getMediaCheckError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
