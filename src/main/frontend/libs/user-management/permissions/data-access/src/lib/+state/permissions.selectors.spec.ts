import { PermissionsEntity } from './permissions.models';
import {
  permissionsAdapter,
  PermissionsPartialState,
  initialState,
} from './permissions.reducer';
import * as PermissionsSelectors from './permissions.selectors';

describe('Permissions Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getPermissionsId = (it: PermissionsEntity) => it.id;
  const createPermissionsEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as PermissionsEntity);

  let state: PermissionsPartialState;

  beforeEach(() => {
    state = {
      permissions: permissionsAdapter.setAll(
        [
          createPermissionsEntity('PRODUCT-AAA'),
          createPermissionsEntity('PRODUCT-BBB'),
          createPermissionsEntity('PRODUCT-CCC'),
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

  describe('Permissions Selectors', () => {
    it('getAllPermissions() should return the list of Permissions', () => {
      const results = PermissionsSelectors.getAllPermissions(state);
      const selId = getPermissionsId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = PermissionsSelectors.getSelected(
        state
      ) as PermissionsEntity;
      const selId = getPermissionsId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getPermissionsLoaded() should return the current "loaded" status', () => {
      const result = PermissionsSelectors.getPermissionsLoaded(state);

      expect(result).toBe(true);
    });

    it('getPermissionsError() should return the current "error" state', () => {
      const result = PermissionsSelectors.getPermissionsError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
