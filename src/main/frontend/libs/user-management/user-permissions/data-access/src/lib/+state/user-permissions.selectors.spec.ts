import { UserPermissionsEntity } from './user-permissions.models';
import {
  userPermissionsAdapter,
  UserPermissionsPartialState,
  initialState,
} from './user-permissions.reducer';
import * as UserPermissionsSelectors from './user-permissions.selectors';

describe('UserPermissions Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getUserPermissionsId = (it: UserPermissionsEntity) => it.id;
  const createUserPermissionsEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as UserPermissionsEntity);

  let state: UserPermissionsPartialState;

  beforeEach(() => {
    state = {
      userPermissions: userPermissionsAdapter.setAll(
        [
          createUserPermissionsEntity('PRODUCT-AAA'),
          createUserPermissionsEntity('PRODUCT-BBB'),
          createUserPermissionsEntity('PRODUCT-CCC'),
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

  describe('UserPermissions Selectors', () => {
    it('getAllUserPermissions() should return the list of UserPermissions', () => {
      const results = UserPermissionsSelectors.getAllUserPermissions(state);
      const selId = getUserPermissionsId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = UserPermissionsSelectors.getSelected(
        state
      ) as UserPermissionsEntity;
      const selId = getUserPermissionsId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getUserPermissionsLoaded() should return the current "loaded" status', () => {
      const result = UserPermissionsSelectors.getUserPermissionsLoaded(state);

      expect(result).toBe(true);
    });

    it('getUserPermissionsError() should return the current "error" state', () => {
      const result = UserPermissionsSelectors.getUserPermissionsError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
