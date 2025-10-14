import { GroupPermissionsEntity } from './group-permissions.models';
import {
  groupPermissionsAdapter,
  GroupPermissionsPartialState,
  initialState,
} from './group-permissions.reducer';
import * as GroupPermissionsSelectors from './group-permissions.selectors';

describe('GroupPermissions Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getGroupPermissionsId = (it: GroupPermissionsEntity) => it.id;
  const createGroupPermissionsEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as GroupPermissionsEntity);

  let state: GroupPermissionsPartialState;

  beforeEach(() => {
    state = {
      groupPermissions: groupPermissionsAdapter.setAll(
        [
          createGroupPermissionsEntity('PRODUCT-AAA'),
          createGroupPermissionsEntity('PRODUCT-BBB'),
          createGroupPermissionsEntity('PRODUCT-CCC'),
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

  describe('GroupPermissions Selectors', () => {
    it('getAllGroupPermissions() should return the list of GroupPermissions', () => {
      const results = GroupPermissionsSelectors.getAllGroupPermissions(state);
      const selId = getGroupPermissionsId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = GroupPermissionsSelectors.getSelected(
        state
      ) as GroupPermissionsEntity;
      const selId = getGroupPermissionsId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getGroupPermissionsLoaded() should return the current "loaded" status', () => {
      const result = GroupPermissionsSelectors.getGroupPermissionsLoaded(state);

      expect(result).toBe(true);
    });

    it('getGroupPermissionsError() should return the current "error" state', () => {
      const result = GroupPermissionsSelectors.getGroupPermissionsError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
