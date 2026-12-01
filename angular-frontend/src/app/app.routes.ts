import { Routes } from '@angular/router';
import {Accounts} from './accounts/accounts';

import {BotUi} from './bot-ui/bot-ui';
import {Customers} from './customers/customers';

export const routes: Routes = [
  {path :"accounts", component: Accounts},
  {path :"customers", component: Customers},
  {path :"bot", component: BotUi}
];
