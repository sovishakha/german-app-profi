# usage: run.sh "new ids"
cd /home/user/app/tools
run(){ n=$1; shift; timeout 280 node $n.js "$@" > /tmp/t/$n.log 2>&1; echo "$n exit $? fails $(grep -ci fail /tmp/t/$n.log)"; }
run look & run speed & run unit & run test & run sync & run fx & run fit & run play $1 & wait
grep -hiE "fail|bad|error" /tmp/t/*.log | head -20
grep -h "360x740" /tmp/t/fit.log | tr '|' '\n' | grep SCROLL
