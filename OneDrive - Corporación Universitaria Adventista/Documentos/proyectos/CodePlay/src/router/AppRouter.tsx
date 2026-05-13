import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { PrivateRoute } from './PrivateRoute'
import { PublicRoute } from './PublicRoute'
import { Landing } from '../pages/Landing/Landing'
import { Login } from '../pages/Login/Login'
import { Signup } from '../pages/Signup/Signup'
import { DashboardLayout } from '../pages/Dashboard/Dashboard.layout'
import { Dashboard } from '../pages/Dashboard/Dashboard'
import { WorldsSection } from '../pages/Dashboard/sections/WorldsSection'
import { AchievementsSection } from '../pages/Dashboard/sections/AchievementsSection'
import { LeaderBoardSection } from '../pages/Dashboard/sections/LeaderBoardSection'
import { WorldDetail } from '../pages/WorldDetail/WorldDetail'
import { Level } from '../pages/Level/Level'
import { ROUTES } from '../constants/routes'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.LANDING} element={<Landing />} />

        <Route element={<PublicRoute />}>
          <Route path={ROUTES.LOGIN} element={<Login />} />
          <Route path={ROUTES.SIGNUP} element={<Signup />} />
        </Route>

        <Route element={<PrivateRoute />}>
          <Route path={ROUTES.DASHBOARD} element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="worlds" element={<WorldsSection />} />
            <Route path="worlds/:worldSlug" element={<WorldDetail />} />
            <Route path="achievements" element={<AchievementsSection />} />
            <Route path="leaderboard" element={<LeaderBoardSection />} />
          </Route>
          <Route path="dashboard/worlds/:worldSlug/levels/:levelId" element={<Level />} />
        </Route>

        <Route path="*" element={<Navigate to={ROUTES.LANDING} replace />} />
      </Routes>
    </BrowserRouter>
  )
}
