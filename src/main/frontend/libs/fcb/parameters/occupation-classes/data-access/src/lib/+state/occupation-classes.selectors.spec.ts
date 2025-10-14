import { OccupationClassesEntity } from './occupation-classes.models';
import {
  occupationClassesAdapter,
  OccupationClassesPartialState,
  initialState,
} from './occupation-classes.reducer';
import * as OccupationClassesSelectors from './occupation-classes.selectors';

describe('OccupationClasses Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getOccupationClassesId = (it: OccupationClassesEntity) => it.id;
  const createOccupationClassesEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`,
    } as OccupationClassesEntity);

  let state: OccupationClassesPartialState;

  beforeEach(() => {
    state = {
      occupationClasses: occupationClassesAdapter.setAll(
        [
          createOccupationClassesEntity('PRODUCT-AAA'),
          createOccupationClassesEntity('PRODUCT-BBB'),
          createOccupationClassesEntity('PRODUCT-CCC'),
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

  describe('OccupationClasses Selectors', () => {
    it('getAllOccupationClasses() should return the list of OccupationClasses', () => {
      const results = OccupationClassesSelectors.getAllOccupationClasses(state);
      const selId = getOccupationClassesId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getSelected() should return the selected Entity', () => {
      const result = OccupationClassesSelectors.getSelected(
        state
      ) as OccupationClassesEntity;
      const selId = getOccupationClassesId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('getOccupationClassesLoaded() should return the current "loaded" status', () => {
      const result =
        OccupationClassesSelectors.getOccupationClassesLoaded(state);

      expect(result).toBe(true);
    });

    it('getOccupationClassesError() should return the current "error" state', () => {
      const result =
        OccupationClassesSelectors.getOccupationClassesError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
