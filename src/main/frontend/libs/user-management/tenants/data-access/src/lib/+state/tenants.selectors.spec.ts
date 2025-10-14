import { TenantsEntity } from './tenants.models';
import {
  tenantsAdapter,
  TenantsPartialState,
  initialState,
} from './tenants.reducer';
import * as TenantsSelectors from './tenants.selectors';

describe('Tenants Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getTenantsId = (it: TenantsEntity) => it.id;
  const createTenantsEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as TenantsEntity);

  let state: TenantsPartialState;

  beforeEach(() => {
    state = {
      tenants: tenantsAdapter.setAll(
        [
          createTenantsEntity('PRODUCT-AAA'),
          createTenantsEntity('PRODUCT-BBB'),
          createTenantsEntity('PRODUCT-CCC'),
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

  describe('Tenants Selectors', () => {
    it('getAllTenants() should return the list of Tenants', () => {
      const results = TenantsSelectors.getAllTenants(state);
      const selId = getTenantsId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = TenantsSelectors.getSelected(state) as TenantsEntity;
      const selId = getTenantsId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getTenantsLoaded() should return the current "loaded" status', () => {
      const result = TenantsSelectors.getTenantsLoaded(state);

      expect(result).toBe(true);
    });

    it('getTenantsError() should return the current "error" state', () => {
      const result = TenantsSelectors.getTenantsError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
