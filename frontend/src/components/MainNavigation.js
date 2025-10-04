import { useState } from 'react';
import FarmerAuth from './FarmerAuth';
import DistributorAuth from './DistributorAuth';
import BackendTest from './BackendTest';
export default function MainNavigation() {
const [currentView, setCurrentView] = useState('home');
const renderView = () =&gt; {
switch (currentView) {
case 'farmer':
return &lt;FarmerAuth /&gt;;
case 'distributor':
return &lt;DistributorAuth /&gt;;
case 'test':
return &lt;BackendTest /&gt;;
default:
return (
<div>
<h1> FarmTrace Blockchain System</h1>
<div>
<h3> Blockchain &amp; Docker Integrated</h3>
<p>Complete traceability from farm to distribution</p>
</div>
<p>
Choose your role to get started:
</p>
</div>
);
}
};
return (
<div>
&lt;nav style={{
backgroundColor: '#2c3e50',
padding: '15px',
display: 'flex',
justifyContent: 'center',
gap: '20px'
}}&gt;
&lt;button
onClick={() =&gt; setCurrentView('home')}
style={{
backgroundColor: currentView === 'home' ? '#3498db' : 'transparent',
color: 'white',
border: '2px solid #3498db',
padding: '10px 20px',
borderRadius: '5px',
cursor: 'pointer'
}}
&gt;
Home
Step 4: Create Main Navigation Component
&lt;/button&gt;
&lt;button
onClick={() =&gt; setCurrentView('farmer')}
style={{
backgroundColor: currentView === 'farmer' ? '#27ae60' : 'transparent',
color: 'white',
border: '2px solid #27ae60',
padding: '10px 20px',
borderRadius: '5px',
cursor: 'pointer'
}}
&gt;
Farmer Portal
&lt;/button&gt;
&lt;button
onClick={() =&gt; setCurrentView('distributor')}
style={{
backgroundColor: currentView === 'distributor' ? '#e74c3c' : 'transparent',
color: 'white',
border: '2px solid #e74c3c',
padding: '10px 20px',
borderRadius: '5px',
cursor: 'pointer'
}}
&gt;
Distributor Portal
&lt;/button&gt;
&lt;button
onClick={() =&gt; setCurrentView('test')}
style={{
backgroundColor: currentView === 'test' ? '#f39c12' : 'transparent',
color: 'white',
border: '2px solid #f39c12',
padding: '10px 20px',
borderRadius: '5px',
cursor: 'pointer'
}}
&gt;
Test Backend
&lt;/button&gt;
&lt;/nav&gt;
&lt;main&gt;
{renderView()}
&lt;/main&gt;
</div>
);
}
