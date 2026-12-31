import * as React from 'react';
import 'mobx-react-lite/batchingForReactDom'; // avoiding unexpected component rendering
import { Provider } from 'mobx-react';
import {
  BrowserRouter as Router, Switch,
  Route
} from 'react-router-dom';

import JobsAppBar from './components/Application-Header/JobsAppBar';
import JobsAppFooter from './components/Application-Footer/JobsAppFooter';
import rootStore from './store/RootStore';
import JobsAppBody from './components/Home-Page/JobsAppBody';
import PersonalZone from './components/Personal-Zone/PersonalZone';


const App: React.FC<{}> = (): JSX.Element => {

  return (
    <Provider
      rootStore={rootStore}
      adsStore={rootStore.adsStore}
      userStore={rootStore.userStore}
    >
      <Router>
        <JobsAppBar />
        <Switch>
          <Route path='/personal' component={PersonalZone} />
          <Route exact path="/" component={JobsAppBody} />
        </Switch>
        <JobsAppFooter />
      </Router>
    </Provider>
  );
}
export default App;