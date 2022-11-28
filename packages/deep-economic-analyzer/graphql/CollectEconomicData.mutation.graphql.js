import {gql} from 'graphql-tag';
import {EconomicEntityFactory, EconomicEntityType} from '@predecos/model';

const economicEntity = EconomicEntityFactory.get({
  name: 'dummy',
  type: EconomicEntityType.Business,
});

const CollectEconomicData = gql`mutation CollectEconomicData($economicEntities: [${economicEntity.graphQLInputType()}!]!){
  collectEconomicData(economicEntities: $economicEntities) {
    success
  }
}`;

export {CollectEconomicData};
