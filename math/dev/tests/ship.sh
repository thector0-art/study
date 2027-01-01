#!/bin/bash
# 공개 앱(열쇠 없음)을 만들고 서명해서 올린 뒤 가상 태블릿 시험을 시작한다.
# 쓰는 법: KS=서명키.jks KS_PASS=... BRANCH=가지 bash math/dev/tests/ship.sh 판번호 "커밋 글"
set -e; cd "$(dirname "$0")/../../.."; V=$1; : "${KS:?}" "${KS_PASS:?}" "${BRANCH:?}"; GH_REPO=${GH_REPO:-thector0-art/study}; export KS_PASS
python3 -I math/dev/make-app.py $V /tmp/m0.apk; zipalign -f -p 4 /tmp/m0.apk /tmp/m1.apk
apksigner sign --ks "$KS" --ks-pass env:KS_PASS --v4-signing-enabled false --out math/app/math.apk /tmp/m1.apk
git add math; git commit -qm "$2"; git push origin HEAD:$BRANCH
gh api -X POST repos/$GH_REPO/actions/workflows/math-app.yml/dispatches -f ref=$BRANCH; sleep 8
gh api "repos/$GH_REPO/actions/workflows/math-app.yml/runs?per_page=1" --jq '.workflow_runs[0].id'
