exports.handler = async function (event) {
  const theheaders = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-store'
  };
  const owner = event.queryStringParameters?.a || '';
  const modname = event.queryStringParameters?.n || '';
  if (!/^[\w.-]+$/.test(owner) || !/^[\w.-]+$/.test(modname)) {
    return { statusCode: 400, headers: theheaders, body: JSON.stringify({ error: 'bad mod name or owner :((' }) };
  }
  const baseurl = `https://thunderstore.io/api/experimental/package/${owner}/${modname}/`;
  const fetchsettings = {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; TABS-Mod-Site/1.0; +https://tabs.turtlewave.dev)',
      'Accept': 'application/json'
    }
  };
  try {
    const pkgres = await fetch(baseurl, fetchsettings);
    if (!pkgres.ok) {
      console.error('ts get packag failleaeaeae', pkgres.status, owner, modname);
      return { statusCode: pkgres.status, headers: theheaders, body: JSON.stringify({ error: `thunderstore package ${pkgres.status}` }) };
    }
    const pkgjson = await pkgres.json();
    const latest = pkgjson.latest || {};
    const version = latest.version_number || '';
    let markdown = '';
    let changelog = '';
    if (version) {
      const [readmeres, changelogres] = await Promise.all([
        fetch(`${baseurl}${version}/readme/`, fetchsettings),
        fetch(`${baseurl}${version}/changelog/`, fetchsettings)
      ]);
      if (readmeres.ok) {
        const readmejson = await readmeres.json();
        markdown = readmejson.markdown || '';
      } else {
        console.warn('get readme ts faill', readmeres.status, owner, modname, version);
      }
      if (changelogres.ok) {
        const changelogjson = await changelogres.json();
        changelog = changelogjson.markdown || '';
      } else if (changelogres.status !== 404) {
        console.warn('get changelog ts faill', changelogres.status, owner, modname, version);
      }
    }
    return {
      statusCode: 200,
      headers: theheaders,
      body: JSON.stringify({
        owner,
        name: modname,
        version,
        description: latest.description || '',
        icon: latest.icon || '',
        categories: pkgjson.categories || pkgjson.community_listings?.[0]?.categories || [],
        downloadlink: latest.download_url || '',
        datecreated: pkgjson.date_created || '',
        dateupdated: pkgjson.date_updated || '',
        downloads: pkgjson.total_downloads ?? null,
        likes: pkgjson.rating_score ?? null,
        markdown,
        changelog
      })
    };
  } catch (error) {
    console.error('get readme threwww ', error);
    return { statusCode: 500, headers: theheaders, body: JSON.stringify({ error: 'couldnt get thunderstore readme' }) };
  }
};