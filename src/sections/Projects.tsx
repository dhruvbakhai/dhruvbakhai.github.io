export function Projects() {
  return (
    <section id="projects">
      <div className="band tableserve">
        <div className="words">
          <h2>TableServe</h2>
          <p className="lead">Scan the code on the table, order with your friends, and watch the kitchen cook it.</p>
          <p>
            Guests order from their own phones. The kitchen, the waiters and the bill counter each get a live screen.
            Behind it are GST bills, coupons, refunds and weekly payouts to each branch.
          </p>
          <p>
            Money is stored in whole paise, never decimals. Sending the same order twice makes one order. When a
            background job fails, it tries again by itself.
          </p>
          <p className="small">React, Express, PostgreSQL, Redis, Prisma. The public demo is coming.</p>
        </div>
        <div className="shots">
          <img className="wide" src="./shots/tableserve-kitchen.jpg" width="1280" height="506" alt="TableServe kitchen screen with live orders" loading="lazy" />
          <img className="phone" src="./shots/tableserve-guest.jpg" width="780" height="1600" alt="TableServe menu on a guest's phone" loading="lazy" />
        </div>
      </div>

      <div className="band devtinder">
        <div className="words">
          <h2>DevTinder</h2>
          <p className="lead">Swipe, match and connect, for developers.</p>
          <p>
            A full app from sign-up to match. The login token stays in a cookie that scripts can’t read, and too many
            wrong passwords block the door for a while.
          </p>
          <p className="small">React, TypeScript, Express, MongoDB, Docker</p>
          <a className="button" href="https://github.com/dhruvbakhai/devTinder">See the code</a>
        </div>
        <div className="shots">
          <img className="wide" src="./shots/devtinder-feed.jpg" width="1366" height="860" alt="DevTinder discover page with a developer's card" loading="lazy" />
          <img className="phone" src="./shots/devtinder-phone.jpg" width="390" height="844" alt="DevTinder discover page on a phone" loading="lazy" />
        </div>
      </div>
    </section>
  )
}
